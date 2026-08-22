import React, { useRef, useState, createContext, useContext } from 'react';
import { motion, type PanInfo } from 'framer-motion';

interface DraggableCardContextType {
  containerRef: React.RefObject<HTMLDivElement | null>;
  bringToFront: (id: string | number) => void;
  activeZIndex: number;
}

const DraggableCardContext = createContext<DraggableCardContextType | null>(null);

export interface DraggableCardContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const DraggableCardContainer: React.FC<DraggableCardContainerProps> = ({
  children,
  className = '',
  ...props
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeZIndex, setActiveZIndex] = useState(50);

  const bringToFront = () => {
    setActiveZIndex((prev) => prev + 1);
  };

  return (
    <DraggableCardContext.Provider value={{ containerRef, bringToFront, activeZIndex }}>
      <div
        ref={containerRef}
        className={['relative w-full overflow-hidden select-none', className].join(' ')}
        {...props}
      >
        {children}
      </div>
    </DraggableCardContext.Provider>
  );
};

export interface DraggableCardBodyProps {
  children: React.ReactNode;
  className?: string;
  id?: string | number;
  initialRotation?: number;
}

export const DraggableCardBody: React.FC<DraggableCardBodyProps> = ({
  children,
  className = '',
  id,
}) => {
  const context = useContext(DraggableCardContext);
  const [zIndex, setZIndex] = useState(20);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = () => {
    setIsDragging(true);
    if (context) {
      context.bringToFront(id || Math.random());
      setZIndex(context.activeZIndex + 1);
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, __: PanInfo) => {
    setIsDragging(false);
  };

  return (
    <motion.div
      drag
      dragConstraints={context?.containerRef || false}
      dragElastic={0.15}
      dragMomentum={true}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      whileDrag={{
        scale: 1.08,
        boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.45)',
        cursor: 'grabbing',
      }}
      style={{ zIndex }}
      className={[
        'rounded-3xl border border-neutral-200 bg-white p-4 shadow-xl shadow-black/5 transition-colors cursor-grab active:cursor-grabbing touch-none dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-white/5 backdrop-blur-xs',
        isDragging ? 'cursor-grabbing' : 'cursor-grab',
        className,
      ].join(' ')}
    >
      {children}
    </motion.div>
  );
};

export default DraggableCardContainer;
