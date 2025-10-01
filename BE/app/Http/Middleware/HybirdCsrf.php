<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken as BaseVerifier;

class HybirdCsrf extends BaseVerifier
{
    protected function tokensMatch($request)
    {
        if ($this->shouldSkipCsrf($request)) {
            return true;
        }

        return parent::tokensMatch($request);
    }
    
    private function shouldSkipCsrf($request)
    {
        if ($request->expectsJson() && !$request->hasHeader('X-CSRF-TOKEN')) {
            return true;
        }
        
        $userAgent = $request->header('User-Agent', '');
        if (strpos(strtolower($userAgent), 'postman') !== false) {
            return true;
        }
        
        if ($request->is('api/*')) {
            return true;
        }
        
        return false;
    }
}