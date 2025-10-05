import { User } from "./user.entity";
import{Repository} from "typeorm";
import{CreateUserDto} from "./dto/create-user.dto";
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateUserDto } from "./dto/update-user.dto";

@Injectable()
export class UsersService{
    constructor(
        @InjectRepository(User) private usersRepository: Repository<User>
      ) {}
      create(user:CreateUserDto){
        const newUser = this.usersRepository.create(user);
        return this.usersRepository.save(newUser);
      }
    findAll(){
      return this.usersRepository.find();
    }
    finAll_id(id:number)
    {
        return this.usersRepository.findOneBy({id});
    }
    async update(id:number,User:UpdateUserDto){
      const userFound=await this.usersRepository.findOneBy({id:id});
      if (!userFound){
        return new HttpException('Usuario no existe' , HttpStatus.NOT_FOUND);//404 no encontrado
      }
      const updateUser= Object.assign(userFound,User)
      return this.usersRepository.save(updateUser);
    }
}


 
