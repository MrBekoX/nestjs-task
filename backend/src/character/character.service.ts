import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { Character } from './character.model';
import { CharacterFilterInput } from './dto/character-filter.input';

@Injectable()
export class CharacterService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filter?: CharacterFilterInput): Promise<Character[]> {
    const where: Prisma.CharacterWhereInput = {};

    if (filter?.status) {
      where.status = filter.status;
    }

    if (filter?.gender) {
      where.gender = filter.gender;
    }

    if (filter?.search && filter.search.trim().length > 0) {
      const term = filter.search.trim();
      where.OR = [
        { name: { contains: term } },
        { description: { contains: term } },
      ];
    }

    const rows = await this.prisma.character.findMany({
      where,
      orderBy: { id: 'asc' },
    });

    return rows as Character[];
  }

  async findOne(id: number): Promise<Character | null> {
    const row = await this.prisma.character.findUnique({ where: { id } });
    return row as Character | null;
  }
}
