import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  create(createStudentDto: CreateStudentDto) {
    const newStudent = this.studentRepository.create(createStudentDto);
    return this.studentRepository.save(newStudent);
  }

  async findAll(search?: string) {
    const queryBuilder = this.studentRepository
      .createQueryBuilder('student')
      .leftJoinAndSelect('student.groups', 'groups');

    if (search) {
      queryBuilder.where(
        '(student.fullName ILIKE :search OR student.phone ILIKE :search)',
        { search: `%${search}%` },
      );
    }

    return await queryBuilder.orderBy('student.createdAt', 'DESC').getMany();
  }

  async findOne(id: number) {
    const student = await this.studentRepository.findOne({
      where: { id },
      relations: ['groups', 'payments', 'attendances'],
    });
    if (!student) throw new NotFoundException(`ID ${id} bo'lgan o'quvchi topilmadi`);
    return student;
  }

  async update(id: number, updateStudentDto: UpdateStudentDto) {
    await this.studentRepository.update(id, updateStudentDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.studentRepository.delete(id);
  }
}
