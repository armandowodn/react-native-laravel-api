<?php

namespace App\Http\Controllers\Chat;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ChatController extends Controller
{
    protected $success = false;
    protected $msgType = "warn";
    protected $msg = "";
    protected $data = [];
    public function send(Request $req) {
        //$params = $req->params;
        $data = [];

        $this->msgType = "success";
        return response()->json([
            'success' => true,
            'msgType' => $this->msgType,
            'msg' => $this->msg,
            'data' => $data
        ]);
    }
}
