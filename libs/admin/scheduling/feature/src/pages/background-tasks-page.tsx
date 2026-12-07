import { useGetScheduledTasksQuery } from '@admin/scheduling/data-access';
import { BackgroundTasksTable } from '@admin/scheduling/ui';
import { AdminPageHeader, NoticeSnackbar } from '@admin/shared/ui';
import { Alert, Card, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { TaskScheduleEditor } from '../components/task-schedule-editor';
import { useRunTaskNow } from '../hooks/use-run-task-now';

import type { TaskNotice } from '../hooks/use-run-task-now';

/** The list refreshes every 30 seconds, so a run's result appears without a reload. */
export const tasksRefreshMs = 30_000;

/**
 * «Система › Фонові задачі»: every background task with its schedule and last results. The eye
 * opens the task; the arrow runs it now; the pencil opens «Змінити розклад» over the list.
 */
export function BackgroundTasksPage() {
  const query = useGetScheduledTasksQuery(undefined, { pollingInterval: tasksRefreshMs });
  const navigate = useNavigate();
  const [editKey, setEditKey] = useState<string | null>(null);
  const [notice, setNotice] = useState<TaskNotice | null>(null);
  const runNow = useRunTaskNow(setNotice);
  const tasks = query.data ?? [];
  const editing = tasks.find((task) => task.key === editKey) ?? null;
  const attention = tasks.filter((task) => task.lastRunFailed || task.overdue).length;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Фонові задачі" />
      <Typography color="text.secondary">
        Задачі задає код: тут змінюють лише розклад, вмикають чи вимикають задачу й запускають її
        вручну. Час — київський.
        {attention > 0 ? ` Потребують уваги: ${attention}.` : ''}
      </Typography>
      {notice && !notice.ok ? (
        <Alert onClose={() => setNotice(null)} severity="error">
          {notice.text}
        </Alert>
      ) : null}
      <Card sx={{ overflow: 'hidden' }} variant="outlined">
        <BackgroundTasksTable
          error={query.isError}
          loading={query.isLoading}
          onEdit={(task) => setEditKey(task.key)}
          onRetry={() => void query.refetch()}
          onRun={(task) => void runNow.run(task)}
          onView={(task) => navigate(`/background-tasks/${encodeURIComponent(task.key)}`)}
          runBusy={runNow.running}
          tasks={tasks}
        />
      </Card>
      {editing ? (
        <TaskScheduleEditor
          key={editing.key}
          onClose={() => setEditKey(null)}
          onSaved={() => {
            setEditKey(null);
            setNotice({ text: 'Розклад збережено.', ok: true });
          }}
          task={editing}
        />
      ) : null}
      <NoticeSnackbar message={notice?.ok ? notice.text : null} onClose={() => setNotice(null)} />
    </Stack>
  );
}

export default BackgroundTasksPage;
