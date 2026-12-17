import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import { Button } from '@mui/material';

/** «Графік» at the end of a row: opens the deviation panel of the product or buyer. */
export function ChartButton({ name, onClick }: { name: string; onClick: () => void }) {
  return (
    <Button
      aria-label={`Графік «${name}»`}
      onClick={onClick}
      size="small"
      startIcon={<BarChartOutlinedIcon fontSize="small" />}
    >
      Графік
    </Button>
  );
}
