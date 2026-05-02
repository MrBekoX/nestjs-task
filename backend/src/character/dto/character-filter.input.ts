import { Field, InputType } from '@nestjs/graphql';
import { CharacterGender, CharacterStatus } from '../character.enums';

@InputType()
export class CharacterFilterInput {
  @Field(() => CharacterStatus, { nullable: true })
  status?: CharacterStatus;

  @Field(() => CharacterGender, { nullable: true })
  gender?: CharacterGender;

  @Field({ nullable: true, description: 'Free-text search on name and description' })
  search?: string;
}
