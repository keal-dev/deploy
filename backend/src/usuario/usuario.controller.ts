import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CrearUsuarioDto } from './dto/crearUsuario.dto';

@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Post()
  crear(@Body() usuario: CrearUsuarioDto ){
    return this.usuarioService.crear(usuario)
  }

  @Get()
  listar(){
    return this.usuarioService.listar()
  }
}
