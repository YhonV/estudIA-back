import { IsEmail, IsNotEmpty, MaxLength, MinLength } from "class-validator";

export class signUpDto{

    @IsEmail()
    email: string;

    @IsNotEmpty()
    @MaxLength(100)
    username: string;

    @IsNotEmpty()
    @MinLength(8)
    password: string;
}