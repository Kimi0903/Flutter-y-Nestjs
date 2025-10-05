import {IsEmail, IsNotEmpty, IsString} from "class-validator";

export class LoginAuthDto {
  //  @IsEmail
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    password: string;
}