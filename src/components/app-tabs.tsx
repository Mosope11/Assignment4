import { NativeTabs } from 'expo-router/native-tabs';
import { createElement } from 'react';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return createElement(
    NativeTabs,
    {
      backgroundColor: colors.background,
      indicatorColor: colors.backgroundElement,
      labelStyle: { selected: { color: colors.text } },
    },
    createElement(
      NativeTabs.Trigger,
      { name: 'index' },
      createElement(NativeTabs.Trigger.Label, null, 'Home'),
      createElement(NativeTabs.Trigger.Icon, {
        src: require('@/assets/images/tabIcons/home.png'),
        renderingMode: 'template',
      })
    ),
    createElement(
      NativeTabs.Trigger,
      { name: 'explore' },
      createElement(NativeTabs.Trigger.Label, null, 'Explore'),
      createElement(NativeTabs.Trigger.Icon, {
        src: require('@/assets/images/tabIcons/explore.png'),
        renderingMode: 'template',
      })
    )
  );
}
