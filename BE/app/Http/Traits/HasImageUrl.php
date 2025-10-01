<?php

namespace App\Http\Traits;

use Illuminate\Support\Str;

trait HasImageUrl 
{
    protected function initializeHasImageUrl()
    {
        $this->appends = array_merge($this->appends, ['image_url']);
    }

    public function getImageUrlAttribute()
    {
        return $this->image
            ? (Str::startsWith($this->image, ['http://', 'https://'])
                ? $this->image
                : url('storage/'.$this->image))
            : null;
    }
}
