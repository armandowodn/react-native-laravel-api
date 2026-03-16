<?php
namespace App\Services;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Config;

use App\Models\User as UserModel;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Firebase\JWT\ExpiredException;

use App\Shared\Response as SharedResponse;

class TokenService
{
    public $id = 0;
    public $role = "";
    public function auth($request)
    {
        $Response = new SharedResponse();
        try {
            $jwt = $request->bearerToken();
            $jwt_cookie = $request->cookie('token');
            $secret = $this->get_jwt_secret();
            $decoded = JWT::decode($jwt, new Key($secret, 'HS256'));
            $this->id = $decoded->sub;
            return true;
        }
        catch (ExpiredException $e) 
        {
            return $Response->unauthorized("Token expired. Please login again");
        }
        catch (SignatureInvalidException $e)
        {
            return $Response->unauthorized("Token expired. Please login again");
        }
        
    }
    public function get_jwt_secret(){
        return config('config.JWT_SECRET');
    }
}