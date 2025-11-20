import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsuarioModule } from './usuario/usuario.module';
import { PublicacionesModule } from './publicaciones/publicaciones.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: 
  [
    ConfigModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGODB_URI!,
    {
      onConnectionCreate : (con) => 
      { 
        console.log(con);
      }
    }),
    UsuarioModule,
    PublicacionesModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

//mongo cloud
//mongodb+srv://nahupazoss:hola123@cluster0.wvx8ks0.mongodb.net/?appName=Cluster0
//ip 190.49.48.69/32 (si se reinicia modem chequear)
