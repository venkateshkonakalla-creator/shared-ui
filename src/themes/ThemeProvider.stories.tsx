import type { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider, useTheme } from './ThemeProvider';
import { Button } from '../components/Button';

const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div className="flex gap-2">
      <Button onClick={() => setTheme('light')} variant={theme === 'light' ? 'default' : 'outline'}>Light</Button>
      <Button onClick={() => setTheme('dark')} variant={theme === 'dark' ? 'default' : 'outline'}>Dark</Button>
      <Button onClick={() => setTheme('system')} variant={theme === 'system' ? 'default' : 'outline'}>System</Button>
    </div>
  );
};

const meta = {
  title: 'Theme/ThemeProvider',
  component: ThemeProvider,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ThemeProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <ThemeSwitcher />,
  },
  render: () => (
    <ThemeProvider>
      <ThemeSwitcher />
    </ThemeProvider>
  ),
};
