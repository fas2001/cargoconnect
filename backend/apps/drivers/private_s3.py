from storages.backends.s3 import S3Storage


class PrivateS3Storage(S3Storage):
    """Justificatifs sur S3, sans URL (même signée) : seule `admin_views` les lit, en journalisant chaque ouverture."""

    def url(self, name, *args, **kwargs):
        raise ValueError("Les justificatifs n'ont pas d'URL publique.")
