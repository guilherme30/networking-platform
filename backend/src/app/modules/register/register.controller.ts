import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Param,
  Delete,
} from '@nestjs/common';
import { RegisterService } from './register.service';

@Controller('register')
export class RegisterController {
  constructor(private readonly registerService: RegisterService) {}

  @Get()
  findAll() {
    return this.registerService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.registerService.findOne(id);
  }

  @Post()
  initialRegister(
    @Body()
    body: {
      name: string;
      email: string;
      enterprise: string;
      reason: string;
      networkId: string;
    },
  ) {
    return this.registerService.initialRegister(body);
  }

  @Put('update')
  register(@Body() body: { id: string }) {
    return this.registerService.register(body);
  }

  @Delete('delete/:id')
  remove(@Param('id') id: string) {
    return this.registerService.remove(id);
  }
}
