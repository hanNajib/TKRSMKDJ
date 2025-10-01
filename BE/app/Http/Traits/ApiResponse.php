<?php

namespace App\Http\Traits;

trait ApiResponse
{
    public static function json($json, int $status = 200) {
        return response()->json($json, $status);
    }

    public static function messageData(string $message, $data = null, int $status = 200) {
        return self::json([
            'message' => $message,
            'data' => $data
        ], $status);
    }

    public static function errorMessage(string $message, $errorMessage, int $status = 400) {
        return self::json([
            'message' => $message,
            'error' => $errorMessage
        ], $status);
    }

    public static function notFound(string $resource = "Resource") {
        return self::json([
            'message' => $resource . " not found"
        ], 404);
    }

    public static function paginateData($data, $page, $size, $total) {
        return self::json([
            'message' => "Data list",
            'pagination' => [
                'page' => $page,
                'size' => $size,
                'total' => $total
            ],
            'data' => $data
        ]);
    }
}