<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

use App\Shared\Response as SharedResponse;

use App\Services\TokenService;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Firebase\JWT\ExpiredException;

class CheckBearerToken {
    public function handle(Request $request, Closure $next): Response {
        $Response = new SharedResponse();
        $TokenService = new TokenService();
        try {
            $user_id = 0;
            $Response = new SharedResponse();
            $requestFromAjax = $request->ajax();
            $method = $request->method();
            $routeName = Route::currentRouteName();

            $jwt = $request->bearerToken();
            $jwt_cookie = $request->cookie('token');

            if (!$jwt_cookie) {
                session(['last_request' => [
                    'url' => $request->fullUrl(),
                    'method' => $request->method(),
                    'payload' => $request->all()
                ]]);
                return $Response->unauthorized("Token expired. Please login again");
            }
            if(isset($jwt) == false) {
                return $Response->unauthorized();
            }
            $secret = $TokenService->get_jwt_secret();
            try {
                $TokenService->auth($request);
                return $next($request);
            } catch (ExpiredException $e) {
                // token is expired
                return $Response->unauthorized("Token expired. Please login again");
            } 
            catch (SignatureInvalidException $e) {
                return $Response->unauthorized("Token expired. Please login again");
            }
            catch (\Exception $e) {
                // token is invalid for other reasons
                $err = "Token invalid: " . $e->getMessage();
                return $Response->unauthorized("Token invalid");
            }
        }
        catch(\Exception $e) {
            return $Response->error();
        }
        //return $Response->unauthorized("Token expired. Please login again");
        return $next($request);
    }
}