import { IsEmail, isEmail, IsNotEmpty, isNotEmpty,
     IsString, isString, MinLength, minLength } from "class-validator";

export class RegisterAuthDto{
   
    @IsNotEmpty({message: 'El nombre no debe de estar vacio'})
    @IsString({message: 'El nombre debe de tener texto'})
    name:string;

    @IsNotEmpty({message: 'El Apellido no debe de estar vacio'})
    @IsString({message: 'El Apellido debe de tener texto'})
    lastname:string;

    @IsNotEmpty({message: 'El Correo no debe de estar vacio'})
    @IsString()
    @IsEmail({},{message: 'El email, no es válido'})
    email:string;
   
    @IsNotEmpty({message: 'El numero no debe de estar vacio'})
    @IsString()
    phone:string;
   
    @IsNotEmpty({message: 'ya existe la contra'})
    @IsString()
    @MinLength(6,{message:"Minimo 6 caracteres"})
    password:string;
   


}