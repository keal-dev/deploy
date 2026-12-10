import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Usuario{

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    nombre: string

    @Column()
    telefono: string
}