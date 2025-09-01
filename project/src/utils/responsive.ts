// Utilitários para responsividade

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export type BreakpointKey = keyof typeof breakpoints;

// Função para verificar se estamos em um breakpoint específico
export const isBreakpoint = (breakpoint: BreakpointKey): boolean => {
  if (typeof window === 'undefined') return false;
  return window.innerWidth >= breakpoints[breakpoint];
};

// Hook para media queries em JavaScript
export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    
    const listener = () => setMatches(media.matches);
    media.addListener(listener);
    
    return () => media.removeListener(listener);
  }, [matches, query]);

  return matches;
};

// Gerador de classes CSS responsivas
export const responsiveClass = (
  base: string,
  sm?: string,
  md?: string,
  lg?: string,
  xl?: string,
  xl2?: string
): string => {
  const classes = [base];
  
  if (sm) classes.push(`sm:${sm}`);
  if (md) classes.push(`md:${md}`);
  if (lg) classes.push(`lg:${lg}`);
  if (xl) classes.push(`xl:${xl}`);
  if (xl2) classes.push(`2xl:${xl2}`);
  
  return classes.join(' ');
};

// Função para calcular colunas de grid responsivas
export const getGridCols = (mobile: number, tablet: number, desktop: number): string => {
  return `grid-cols-${mobile} md:grid-cols-${tablet} lg:grid-cols-${desktop}`;
};

// Função para spacing responsivo
export const getResponsiveSpacing = (mobile: string, desktop: string): string => {
  return `${mobile} lg:${desktop}`;
};