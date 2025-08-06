import { useState } from 'react';
import {
    Button,
    TextField,
    Select,
    MenuItem,
    Box,
    Typography,
    IconButton
} from '@mui/material';
import { Fullscreen, FullscreenExit } from '@mui/icons-material';

interface Question {
    id: number;
    title: string;
    votes: number;
    answers: number;
    views: number;
}

interface StackOverflowWidgetProps {
    widgetId: string;
    className?: string;
}

export const StackOverflowWidget = ({ widgetId, className }: StackOverflowWidgetProps) => {
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [questions] = useState<Question[]>([
        { id: 1, title: 'Как использовать React Router?', votes: 15, answers: 4, views: 120 },
        { id: 2, title: 'Оптимизация производительности React', votes: 8, answers: 2, views: 85 },
    ]);

    const toggleFullScreen = () => {
        setIsFullScreen(!isFullScreen);
    };

    return (
        <Box
            className={className}
            sx={{
                width: isFullScreen ? '100vw' : '100%',
                height: isFullScreen ? '100vh' : 'auto',
                position: isFullScreen ? 'fixed' : 'static',
                top: 0,
                left: 0,
                zIndex: isFullScreen ? 9999 : 'auto',
                bgcolor: 'background.paper',
                p: 2,
                boxShadow: isFullScreen ? 0 : 1,
                // Добавляем widgetId как data-атрибут для возможного использования в CSS/JS
                'data-widget-id': widgetId
            }}
        >
            <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography variant="h6">Вопросы</Typography>
                <IconButton
                    onClick={toggleFullScreen}
                    aria-label={isFullScreen ? 'Свернуть' : 'Развернуть'}
                >
                    {isFullScreen ? <FullscreenExit /> : <Fullscreen />}
                </IconButton>
            </Box>

            <Box display="flex" gap={1} mb={2}>
                <TextField
                    size="small"
                    placeholder="Поиск вопросов..."
                    fullWidth
                    inputProps={{ 'aria-label': 'Поиск вопросов' }}
                />
                <Select
                    size="small"
                    defaultValue="newest"
                    aria-label="Фильтр вопросов"
                >
                    <MenuItem value="newest">Новые</MenuItem>
                    <MenuItem value="votes">По голосам</MenuItem>
                </Select>
            </Box>

            <Button
                variant="contained"
                fullWidth
                sx={{ mb: 2 }}
                aria-label="Задать вопрос"
            >
                Задать вопрос
            </Button>

            <Box
                sx={{ maxHeight: 400, overflow: 'auto' }}
                aria-live="polite"
            >
                {questions.map(q => (
                    <Box
                        key={`${widgetId}-question-${q.id}`}
                        py={1}
                        borderBottom="1px solid #eee"
                    >
                        <Typography variant="body2" color="text.secondary">
                            {q.votes} голосов • {q.answers} ответов • {q.views} просмотров
                        </Typography>
                        <Typography variant="body1">{q.title}</Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
};