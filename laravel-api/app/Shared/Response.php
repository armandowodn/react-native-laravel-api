<?php
namespace App\Shared;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Config;

class Response
{
    public function unauthorized($msg = ""){
        $error_status = 401;
        $data = [
            'success' => 'warn',
            'msgType' => 'warn',
            'message' => $msg,
            'data' => []
        ];
        return response()->json($data, $error_status);
    }
    public function error(){
        $error_status = 500;
        $response_message = "Something wrong from the server.";
        $error = $response_message[$error_status];
        $data = [
            'msg' => $error['msg'],
            'data' => [],
            'success' => false,
            'msgType' => $error['msgType'],
            'msgTitle' => $error['msgTitle'],
            'status_code' => $error_status,
        ];
        return response()->json($data, $error_status);
    }
}