declare module 'react-native-heroicons/outline' {
  import { FC } from 'react';
  import { SvgProps } from 'react-native-svg';
  export const BellIcon: FC<SvgProps>;
  export const MagnifyingGlassIcon: FC<SvgProps>;
  // Add others as needed or use a wildcard
  export const [key: string]: FC<SvgProps>;
}

declare module 'react-native-heroicons/solid' {
  import { FC } from 'react';
  import { SvgProps } from 'react-native-svg';
  export const [key: string]: FC<SvgProps>;
}
