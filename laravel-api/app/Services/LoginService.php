<?php
namespace App\Services;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Hash;

use App\Models\User;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class LoginService {
    public $msgType = "warn";
    public $msg = "Already Takenx!.";
    public $data = [];
    public function verify($email,$password){
        $name = explode('@', $email)[0];

        $check_user = User::where(['email' => $email ])->select([
            'id',
            'password',
        ])->first();

        if($check_user == null) {
            $this->data["error"] = "email";
            $this->msg = "Email not found!";
            return $this;
        }

        if(!Hash::check($password, $check_user->password)) {
            $this->data["error"] = "password";
            $this->msg = "Incorrect Password!";
            return $this;
        }
        $info = User::where([
            'email' => $email
        ])
        ->select([
            'id'
        ])
        ->first();
        $user_id= $info->id;
        $user = User::find($user_id);
        $token = $user->createToken('API Token')->plainTextToken;

        $now = Carbon::now()->timestamp;
        $minsExpired = 120;
        //$minsExpired = 1;
        $expire = Carbon::now()->addMinutes($minsExpired)->timestamp;

        $payload = [
            'sub' => $user_id,
            'iat' => $now,
            'exp' => $expire,
        ];

        $secret = config('config.JWT_SECRET');
        $jwt = JWT::encode($payload, $secret, 'HS256');
        $this->data = [
                'token' => $jwt,
                'minsExpired' => $minsExpired,
        ];

        $this->msgType = "success";
        $this->msg = "Successfully Login!.";
    }
}