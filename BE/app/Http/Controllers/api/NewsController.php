<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Http\Requests\NewsStoreRequest;
use App\Http\Resources\NewsResource;
use App\Models\News;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class NewsController extends Controller
{
    public function index(Request $req)
    {
        $page = $req->query('page', 1);
        $size = $req->query('size', 10);
        $search = $req->query('s');
        $sortBy = $req->query('sortBy', 'title');
        $sortDir = $req->query('sortDir', 'desc');

        $query = News::published()->orderBy($sortBy, $sortDir)->with(['categories', 'author']);

        if ($search) {
            $query->where('title', 'like', "%$search%")
                ->orWhere('content', 'like', "%$search%");
        }

        $news = $query->take($size)->skip(($page - 1) * $size)->get();

        return $this->paginateData(NewsResource::collection($news), $page, $size, $news->count());
    }

    public function drafts(Request $req)
    {
        $page = $req->query('page', 1);
        $size = $req->query('size', 10);
        $search = $req->query('s');
        $sortBy = $req->query('sortBy', 'title');
        $sortDir = $req->query('sortDir', 'desc');

        $query = News::where('status', 'draft')->sort($sortBy, $sortDir)->with(['categories', 'author']);

        if ($search) {
            $query->where('title', 'like', "%$search%")
                ->orWhere('content', 'like', "%$search%");
        }

        $news = $query->take($size)->skip(($page - 1) * $size)->get();

        return $this->paginateData(NewsResource::collection($news), $page, $size, $news->count());
    }


    public function myNews(Request $req)
    {
        $page = $req->query('page', 1);
        $size = $req->query('size', 10);
        $search = $req->query('s');
        $sortBy = $req->query('sortBy', 'title');
        $sortDir = $req->query('sortDir', 'desc');

        $query = News::where('author_id', Auth::id())->sort($sortBy, $sortDir)->with(['categories', 'author']);

        if ($search) {
            $query->where('title', 'like', "%$search%")
                ->orWhere('content', 'like', "%$search%");
        }

        $news = $query->take($size)->skip(($page - 1) * $size)->get();

        return $this->paginateData(NewsResource::collection($news), $page, $size, $news->count());
    }

    public function show($id)
    {
        $news = News::findAccessible($id, Auth::user());
        if (!$news) {
            return $this->notFound();
        }
        return $this->messageData("News detail", $news);
    }

    public function latest()
    {
        $news = News::with(['categories', 'author'])->published()->latest()->take(5)->get();
        return $this->messageData("Latest news", NewsResource::collection($news));
    }

    public function store(NewsStoreRequest $req)
    {
        $data = $req->validated();
        $data['author_id'] = Auth::id();

        try {
            DB::beginTransaction();
            $news = News::create($data);

            if (request()->hasFile('image')) {
                $imagePath = request()->file('image')->store('news_images', 'public');
                $news->image = $imagePath;
                $news->save();
            }

            if (isset($data['categories'])) {
                $news->categories()->sync($data['categories']);
            }
            return $this->messageData("News created", new NewsResource($news), 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return $this->errorMessage("News creation failed", $e->getMessage(), 500);
        } finally {
            DB::commit();
        }
    }

    public function update(NewsStoreRequest $req, $id)
    {
        $news = News::find($id);
        if (!$news) {
            return $this->notFound("News");
        }

        if ($news->author_id !== Auth::id() && Auth::user()->role !== 'admin') {
            return $this->errorMessage("Forbidden", "You do not have permission to delete this news", 403);
        }

        $data = $req->validated();

        try {
            DB::beginTransaction();
            $news->update($data);

            if (request()->hasFile('image')) {
                $oldImage = $news->image;
                if ($oldImage && Storage::disk('public')->exists($oldImage)) {
                    Storage::disk('public')->delete($oldImage);
                }
                $imagePath = request()->file('image')->store('news_images', 'public');
                $news->image = $imagePath;
                $news->save();
            }

            if (isset($data['categories'])) {
                $news->categories()->sync($data['categories']);
            }
            return $this->messageData("News updated", $news);
        } catch (\Exception $e) {
            DB::rollBack();
            return $this->errorMessage("News update failed", $e->getMessage(), 500);
        } finally {
            DB::commit();
        }
    }

    public function destroy($id)
    {
        $news = News::find($id);
        if (!$news) {
            return $this->notFound("News");
        }

        if ($news->author_id !== Auth::id() && Auth::user()->role !== 'admin') {
            return $this->errorMessage("Forbidden", "You do not have permission to delete this news", 403);
        }

        try {
            DB::beginTransaction();
            $oldImage = $news->image;
            if ($oldImage && Storage::disk('public')->exists($oldImage)) {
                Storage::disk('public')->delete($oldImage);
            }
            $news->categories()->detach();
            $news->delete();
            return $this->messageData("News deleted");
        } catch (\Exception $e) {
            DB::rollBack();
            return $this->errorMessage("News deletion failed", $e->getMessage(), 500);
        } finally {
            DB::commit();
        }
    }

    public function changeStatus(Request $req, $id)
    {
        $news = News::find($id);
        if (!$news) {
            return $this->notFound("News");
        }

        $req->validate([
            'status' => 'required|in:draft,pending,published,rejected'
        ]);

        $news->status = $req->status;
        $news->save();

        return $this->messageData("News status updated", $news);
    }
}
