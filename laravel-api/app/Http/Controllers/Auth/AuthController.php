<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Services\RegisterService;
use App\Services\LoginService;

class AuthController extends Controller
{
    protected $success = false;
    protected $msgType = "warn";
    protected $msg = "Already Takenx!.";
    protected $data = [];
    protected $total = 0;
    public function login(Request $req){
        
        $LoginService = new LoginService;
        $params = $req->params;
        
        $data = [];
        if(isset($params['email']) && isset($params['password'])) {
            $LoginService->verify($params['email'],$params['password']);
            $this->msgType = $LoginService->msgType;
            $this->msg = $LoginService->msg;
            $data = $LoginService->data;
        }

        if($this->msgType == "success") {
            return response()->json([
                'success' => true,
                'msgType' => $this->msgType,
                'msg' => $this->msg,
                'data' => $data
            ])
            ->cookie('token', $data['token'], $data['minsExpired'], null, null, false, true)
            ;
        }
        else {
            return response()->json([
                'success' => true,
                'msgType' => $this->msgType,
                'msg' => $this->msg,
                'data' => $data
            ]);
        }
        
    }
    public function register(Request $req){
        $RegisterService = new RegisterService;
        $params = $req->params;
        
        $data = [];
        if(isset($params['email']) && isset($params['password'])) {
            $RegisterService->save($params['email'],$params['password']);
            $this->msgType = $RegisterService->msgType;
            $this->msg = $RegisterService->msg;
            $data = $RegisterService->data;
        }
        
        if($this->msgType == "success") {
            return response()->json([
                'success' => true,
                'msgType' => $this->msgType,
                'msg' => $this->msg,
                'data' => $data
            ])
            ->cookie('token', $data['token'], $data['minsExpired'], null, null, false, true)
            ;
        }
        else {
            return response()->json([
                'success' => true,
                'msgType' => $this->msgType,
                'msg' => $this->msg,
                'data' => $data
            ]);
        }

        // return response()->json([
        //         'success' => $this->success,
        //         'msgType' => $this->msg,
        //         'message' => $this->msgType,
        //         'data' => $data
        //     ])
        //     ->cookie('token', $data['token'], $data['minsExpired'], null, null, false, true)
        //     ;
    }
}
