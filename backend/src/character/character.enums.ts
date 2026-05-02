import { registerEnumType } from '@nestjs/graphql';

export enum CharacterStatus {
  ALIVE = 'ALIVE',
  DEAD = 'DEAD',
  UNKNOWN = 'UNKNOWN',
}

export enum CharacterGender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  UNKNOWN = 'UNKNOWN',
}

registerEnumType(CharacterStatus, {
  name: 'CharacterStatus',
  description: 'Life status of the character',
});

registerEnumType(CharacterGender, {
  name: 'CharacterGender',
  description: 'Gender of the character',
});
