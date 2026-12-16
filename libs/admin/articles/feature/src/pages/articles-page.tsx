import {
  useGetAdminArticlesQuery,
  useMoveLegacyArticleCoversMutation,
} from '@admin/articles/data-access';
import { filterArticlesByPublication } from '@admin/articles/model';
import { ArticlePublicationToggle, ArticlesDataGrid } from '@admin/articles/ui';
import { CanEdit } from '@admin/shared/access';
import { useRouteNotice } from '@admin/shared/routing';
import { AdminPageHeader, NoticeSnackbar } from '@admin/shared/ui';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import { Alert, Button, Card, Stack, Typography } from '@mui/material';
import { useCallback, useMemo, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

import { articleCoverErrorMessage } from '../errors/article-error-message';

import type { ArticlePublicationFilter, ArticleSummary } from '@admin/articles/model';

/** Site articles, newest first; drafts are marked. */
export function ArticlesPage() {
  const navigate = useNavigate();
  const query = useGetAdminArticlesQuery();
  const routeNotice = useRouteNotice();
  const [moveLegacyCovers, moving] = useMoveLegacyArticleCoversMutation();
  const [publication, setPublication] = useState<ArticlePublicationFilter>('all');
  const rows = useMemo(
    () => filterArticlesByPublication(query.data ?? [], publication),
    [query.data, publication],
  );
  const [notice, setNotice] = useState<string | null>(null);
  const [moveError, setMoveError] = useState<string | null>(null);
  const legacyCount = (query.data ?? []).filter((article) => article.hasLegacyCover).length;
  const moveCovers = async () => {
    setMoveError(null);
    try {
      const moved = await moveLegacyCovers().unwrap();
      setNotice(`Перенесено в CDN обкладинок: ${moved}.`);
    } catch (error) {
      setMoveError(articleCoverErrorMessage(error));
    }
  };
  const open = useCallback(
    (article: ArticleSummary) => navigate(`/articles/${article.id}`),
    [navigate],
  );

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={
          <CanEdit>
            <Button
              component={RouterLink}
              startIcon={<AddOutlinedIcon />}
              to="/articles/new"
              variant="contained"
            >
              Нова стаття
            </Button>
          </CanEdit>
        }
        title="Статті"
      />
      <Typography color="text.secondary" variant="body2">
        Статті розділу «Статті» на сайті, українською та російською. Чернетки на сайті не видно.
      </Typography>
      {legacyCount > 0 && (
        <Alert
          action={
            <CanEdit>
              <Button color="inherit" disabled={moving.isLoading} onClick={moveCovers} size="small">
                {moving.isLoading ? 'Переносимо…' : 'Перенести в CDN'}
              </Button>
            </CanEdit>
          }
          severity="warning"
        >
          {`Старих обкладинок поза CDN: ${legacyCount}. Їх можна перенести в папку «Статті» медіатеки одним натиском; на сайті вони не зміняться.`}
          {moveError && (
            <Typography sx={{ mt: 0.5 }} variant="body2">
              {moveError}
            </Typography>
          )}
        </Alert>
      )}
      <ArticlePublicationToggle onChange={setPublication} value={publication} />
      <Card sx={{ overflow: 'hidden' }} variant="outlined">
        <ArticlesDataGrid
          error={query.isError}
          loading={query.isFetching}
          onOpen={open}
          onRetry={() => query.refetch()}
          rows={rows}
        />
      </Card>
      <NoticeSnackbar message={routeNotice.notice} onClose={routeNotice.close} />
      <NoticeSnackbar message={notice} onClose={() => setNotice(null)} />
    </Stack>
  );
}

export default ArticlesPage;
