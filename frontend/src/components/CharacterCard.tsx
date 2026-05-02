'use client';

import Image from 'next/image';
import { CharactersQuery } from '@/generated/graphql';

type Character = CharactersQuery['characters'][number];

const STATUS_LABEL: Record<Character['status'], string> = {
  ALIVE: 'Alive',
  DEAD: 'Dead',
  UNKNOWN: 'Unknown',
};

const GENDER_LABEL: Record<Character['gender'], string> = {
  MALE: 'Male',
  FEMALE: 'Female',
  UNKNOWN: 'Unknown',
};

export function CharacterCard({ character }: { character: Character }) {
  const statusClass = character.status.toLowerCase();

  return (
    <article className="card">
      <Image
        src={character.image}
        alt={character.name}
        width={400}
        height={400}
        className="card-img"
        unoptimized
      />
      <div className="card-body">
        <h2 className="card-title">{character.name}</h2>
        <div className="tags">
          <span className={`tag ${statusClass}`}>
            <span className="dot" />
            {STATUS_LABEL[character.status]}
          </span>
          <span className="tag">{GENDER_LABEL[character.gender]}</span>
        </div>
        <p className="desc">{character.description}</p>
      </div>
    </article>
  );
}
