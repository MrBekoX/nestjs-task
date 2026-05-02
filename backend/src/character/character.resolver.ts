import { Args, Int, Query, Resolver } from '@nestjs/graphql';

import { Character } from './character.model';
import { CharacterService } from './character.service';
import { CharacterFilterInput } from './dto/character-filter.input';

@Resolver(() => Character)
export class CharacterResolver {
  constructor(private readonly characterService: CharacterService) {}

  @Query(() => [Character], { name: 'characters' })
  async characters(
    @Args('filter', { type: () => CharacterFilterInput, nullable: true })
    filter?: CharacterFilterInput,
  ): Promise<Character[]> {
    return this.characterService.findAll(filter);
  }

  @Query(() => Character, { name: 'character', nullable: true })
  async character(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<Character | null> {
    return this.characterService.findOne(id);
  }
}
