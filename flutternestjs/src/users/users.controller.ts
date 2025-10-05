import { Controller, Post ,Body, Get, Param, ParseIntPipe, Put } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private Userservice:UsersService){}
    @Post()
    create(@Body() user: CreateUserDto) {
        return this.Userservice.create(user);
    }
    
    @Get()
    findAll(){
        return this.Userservice.findAll();
    }

    @Get(':id')
    finfBid (@Param('id', ParseIntPipe) id: number){
        return this.Userservice.finAll_id(id);
    }

    @Put(':id')
    update (@Param('id', ParseIntPipe) id: number, @Body() user:UpdateUserDto){
        return this.Userservice.update(id,user);
    }
}
