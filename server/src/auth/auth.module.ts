import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { JwtStrategy } from './jwt.strategy';
import { UsuarioModule } from 'src/usuario/usuario.module';
import { AuthService } from './auth.service';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secreto123',
      signOptions: { expiresIn: '1h' },
    }),
    UsuarioModule,
  ],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, JwtStrategy], // exporta lo que necesites usar fuera
})
export class AuthModule {}
