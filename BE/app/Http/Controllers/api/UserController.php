<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Http\Requests\UserStoreRequest;
use App\Http\Requests\UserUpdateRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index(Request $req) {
        $page = $req->query('page', 1);
        $size = $req->query('size', 10);
        $search = $req->query('s');
        $sortBy = $req->query('sortBy', 'title');
        $sortDir = $req->query('sortDir', 'desc');
        $inactive = $req->query('inactive', 'false');

        $query = User::orderBy($sortBy, $sortDir);

        if( $search ) {
            $query->where('name', 'like', "%$search%")
                ->orWhere('role', 'like', "%$search%")
                ->orWhere('email', 'like', "%$search%");
        }

        if($inactive) {
            $query->onlyTrashed();
        }

        $users = $query->take($size)->skip(($page - 1) * $size )->get();

        return $this->paginateData($users, $page, $size, $users->count());
    }

    public function show($id) {
        $user = User::find($id);
        if( !$user ) {
            return $this->errorMessage("User not found", "No user found with ID $id", 404);
        }
        return $this->messageData("User retrieved", $user);
    }

    public function store(UserStoreRequest $req) {
        $data = $req->validated();
        $data['password'] = Hash::make($data['password']);
        $user = User::create($data);
        return $this->messageData("User created", $user, 201);
    }

    public function update(UserUpdateRequest $req, int $id) {
        $data = $req->validated();
        if( isset($data['password']) ) {
            $data['password'] = Hash::make($data['password']);
        }
        $user = User::find($id);
        if( !$user ) {
            return $this->errorMessage("User not found", "No user found with ID " . $id, 404);
        }
        $user->update($data);
        return $this->messageData("User updated", $user);
    }

    public function delete($id) {
        $user = User::find($id);
        if( !$user ) {
            return $this->errorMessage("User not found", "No user found with ID " . $id, 404);
        }
        $user->delete();
        return $this->messageData("User deleted");
    }

    public function restore($id) {
        $user = User::withTrashed()->find($id);
        if( !$user ) {
            return $this->errorMessage("User not found", "No user found with ID " . $id, 404);
        }
        if( !$user->trashed() ) {
            return $this->errorMessage("User is not deleted", "User with ID $id is not deleted", 400);
        }
        $user->restore();
        return $this->messageData("User restored", $user);
    }
    
}
