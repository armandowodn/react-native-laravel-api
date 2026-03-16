<?php
namespace App\Services;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Hash;

use App\Models\User;

class UserService {
    public $msgType = "warn";
    public $msg = "Already Takenx!.";
    public $data = [];

    public $user_id = 0;
    public function save($data){
        $check = User::where([
            'email' => $data['email']
        ])
        ->where('id','!=',$this->user_id)
        ->first();
        if($check) {
            $this->msg = "Email already Taken!.";
            return $this;
        }

        $save_info = User::find($this->user_id);
        $save_info->fullName = $data['fullName'];
        $save_info->email = $data['email'];
        if(isset($data["password"])) {
            $save_info->password = Hash::make($data["password"]);
        }
        $save_info->fullName = $data['bio'];
        $save_info->gender = $data['gender'];
        $save_info->bio = $data['bio'];
        $save_info->dob = $data['dob'];
        $save_info->notifications = (isset($data['notifications']) ? $data['notifications'] : false);
        $save_info->updated_at = Carbon::now();
        $save_info->save();
        $this->msgType = "success";
        $this->msg = "Successfully Registered!.";
    }

    public function info(){
        $this->data = [];
        $check = User::where('id','=',$this->user_id)
        ->first();

        if($check){
            $this->data = [
                'email' => $check->email,
                'fullName' => $check->fullName,
                'bio' => $check->bio,
                'gender' => $check->gender,
                'dob' => $check->dob,
                'notifications' => $check->notifications,
            ];
        }

        $this->msgType = "success";
        $this->msg = "";
    }
}