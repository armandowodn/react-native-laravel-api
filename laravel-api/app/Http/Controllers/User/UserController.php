<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\UserService;
use App\Services\TokenService;
class UserController extends Controller
{
    protected $success = false;
    protected $msgType = "warn";
    protected $msg = "Already Taken!.";
    protected $data = [];
    protected $total = 0;
    public function index(Request $req){
        $data = [
            'firstName' => "Armando",
            'lastName' => "Manalaotao",
            'age' => 29,
            'address' => "Caloocan City",
        ];
        return response()->json([
            'success' => true,
            'msgType' => $this->msgType,
            'msg' => $this->msg,
            'data' => $data
        ]);
    }

    public function info(Request $req){
        $data = [];
        $TokenService = new TokenService();
        $TokenService->auth($req);  
        $user_id = $TokenService->id;
        $UserService = new UserService();

        $UserService->user_id = $user_id;
        $UserService->info();
        $this->msgType = $UserService->msgType;
        $this->msg = $UserService->msg;
        $data = $UserService->data;
        return response()->json([
            'success' => true,
            'msgType' => $this->msgType,
            'msg' => $this->msg,
            'data' => $data
        ]);
    }

    public function save(Request $req){
        $TokenService = new TokenService();
        $TokenService->auth($req);  
        $user_id = $TokenService->id;
        $params = $req->params;
        $params = $params['params'];
        $UserService = new UserService();

        $UserService->user_id = $user_id;
        $UserService->save($params);
        $this->msgType = $UserService->msgType;
        $this->msg = $UserService->msg;
        $data = $UserService->data;
        return response()->json([
            'success' => true,
            'msgType' => $this->msgType,
            'msg' => $this->msg,
            'data' => $data
        ]);
    }
}
