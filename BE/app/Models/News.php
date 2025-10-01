<?php

namespace App\Models;

use App\Http\Traits\HasImageUrl;
use Illuminate\Database\Eloquent\Model;

class News extends Model
{
    use HasImageUrl;
    protected $guarded = [];
    protected $with = ['categories', 'author'];

    // RELATIONSHIPS
    public function categories()
    {
        return $this->belongsToMany(Category::class, 'category_news', 'news_id', 'category_id');
    }

    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }


    // SCOPES
    public function scopeFindAccessible($query, $id, $user = null)
    {
        return $query->with(['categories', 'author'])
            ->accessible($user)
            ->find($id);
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }
}
