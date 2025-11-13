import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/database/prisma.service';

@Injectable()
export class RegisterService {
  constructor(private prismaService: PrismaService) {}

  async findAll() {
    try {
      return await this.prismaService.register.findMany({
        where: { status: { not: 'DELETED' } },
      });
    } catch (err) {
      console.error('Error trying find registers:', err);
    }
  }

  async findOne(id) {
    try {
      return await this.prismaService.register.findUnique({
        where: { id: Number(id) },
      });
    } catch (err) {
      console.error('Error trying find registers:', err);
    }
  }

  async initialRegister(body: {
    name: string;
    email: string;
    enterprise: string;
    reason: string;
    networkId: string;
  }) {
    try {
      const register = await this.prismaService.register.create({
        data: {
          name: body.name,
          email: body.email,
          enterprise: body.enterprise,
          reason: body.reason,
          status: 'PRE_REGISTERED',
          networkId: Number(body.networkId),
        },
      });

      return register;
    } catch (err) {
      console.error('Error trying create register:', err);
    }
  }

  async register(body: { id: string }) {
    try {
      const registerUpdated = await this.prismaService.register.update({
        where: { id: Number(body?.id) },
        data: {
          status: 'REGISTERED',
        },
      });
      return registerUpdated;
    } catch (err) {
      console.error('Error trying update register:', err);
    }
  }

  async remove(id: string) {
    try {
      await this.prismaService.register.update({
        where: { id: Number(id) },
        data: { status: 'DELETED' },
      });
      return true;
    } catch (err) {
      console.error('Error trying delete register:', err);
    }
  }
}
