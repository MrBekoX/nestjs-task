import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ?? 'http://localhost:4000/graphql',
  documents: ['src/**/*.graphql', 'src/**/*.ts', 'src/**/*.tsx'],
  generates: {
    'src/generated/graphql.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-query',
      ],
      config: {
        fetcher: {
          func: '@/lib/graphql-client#graphqlFetcher',
          isReactHook: false,
        },
        exposeQueryKeys: true,
        exposeFetcher: true,
        reactQueryVersion: 5,
        legacyMode: false,
        addInfiniteQuery: false,
      },
    },
  },
};

export default config;
