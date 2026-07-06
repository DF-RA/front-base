import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { colors } from './palette';

/**
 * Página de "fundamentos" del design system. No es un componente de la app,
 * sino la referencia viva de tokens: colores y tipografía.
 */
function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <Stack spacing={0.5} sx={{ width: 120 }}>
      <Box
        sx={{
          height: 56,
          borderRadius: 1,
          bgcolor: value,
          border: '1px solid rgba(0,0,0,0.12)',
        }}
      />
      <Typography variant="caption" sx={{ fontWeight: 700 }}>
        {name}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {value}
      </Typography>
    </Stack>
  );
}

function Foundations() {
  return (
    <Stack spacing={4} sx={{ p: 3, maxWidth: 900 }}>
      <Box>
        <Typography variant="h3" gutterBottom>
          Front Base — Fundamentos
        </Typography>
        <Typography color="text.secondary">
          Tokens base del design system. Todos los componentes se construyen
          sobre esta paleta.
        </Typography>
      </Box>

      <Box>
        <Typography variant="h5" gutterBottom>
          Marca
        </Typography>
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>
          <Swatch name="Primary" value={colors.primary.main} />
          <Swatch name="Secondary" value={colors.secondary.main} />
          <Swatch name="Neutral 900" value={colors.neutral[900]} />
          <Swatch name="Neutral 100" value={colors.neutral[100]} />
        </Stack>
      </Box>

      <Box>
        <Typography variant="h5" gutterBottom>
          Estados
        </Typography>
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>
          <Swatch name="Success" value={colors.success} />
          <Swatch name="Info" value={colors.info} />
          <Swatch name="Warning" value={colors.warning} />
          <Swatch name="Error" value={colors.error} />
        </Stack>
      </Box>

      <Box>
        <Typography variant="h5" gutterBottom>
          Tipografía
        </Typography>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h2">Heading</Typography>
          <Typography variant="body1">
            Texto de cuerpo con la fuente base del tema. Legible y neutro,
            listo para adaptarse a cualquier marca.
          </Typography>
        </Paper>
      </Box>
    </Stack>
  );
}

const meta = {
  title: 'Fundamentos/Design Tokens',
  component: Foundations,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Foundations>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {};
