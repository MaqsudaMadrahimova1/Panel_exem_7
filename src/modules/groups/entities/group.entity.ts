import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToMany, JoinTable } from 'typeorm';
import { Student } from '../../students/entities/student.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('groups')
export class Group {
  @PrimaryGeneratedColumn()
  id!: number;

  @ApiProperty({ example: 'Backend Node.js' })
  @Column()
  name!: string;

  @ApiProperty({ example: 'Software Engineering' })
  @Column()
  direction!: string;

  @ApiProperty({ example: 'Eshmatov Toshmat' })
  @Column()
  teacherName!: string;

  @ApiProperty({ example: ['Du', 'Chor', 'Ju'] })
  @Column('text', { array: true })
  days!: string[];

  @ApiProperty({ example: '18:00' })
  @Column()
  startTime!: string;

  @ApiProperty({ example: '5-xona' })
  @Column()
  room!: string;

  @ApiProperty({ example: 600000 })
  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  price!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToMany(() => Student)
  @JoinTable()
  students!: Student[];
}
