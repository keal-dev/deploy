import { Injectable, NotFoundException } from '@nestjs/common';
import { CrearUsuarioDto } from './dto/crearUsuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './usuario';
import { Repository } from 'typeorm';

@Injectable()
export class UsuarioService {
   
    constructor(
        @InjectRepository(Usuario) private readonly usuarioRepository: Repository<Usuario>
    ) { }

    async crear(usuario: CrearUsuarioDto) {
        const nuevoUsuario = this.usuarioRepository.create(usuario)
        const usuarioGuardado = await this.usuarioRepository.save(nuevoUsuario)
        return usuarioGuardado
    }

    async listar() {
       const usuarios = await this.usuarioRepository.find()
       if(usuarios.length ==0){
          new NotFoundException("No se econtraron usuarios")
       }
       return usuarios
    }

}
