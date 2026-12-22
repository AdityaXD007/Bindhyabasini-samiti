from django.core.management.base import BaseCommand, CommandError

from core.sample import delete_sample_data


class Command(BaseCommand):
    help = "Delete ALL sample/placeholder records created by seed_sample_data (and their uploaded files)."

    def add_arguments(self, parser):
        parser.add_argument("--yes", action="store_true", help="Do not ask for confirmation.")

    def handle(self, *args, **options):
        if not options["yes"]:
            answer = input("This deletes every record marked SAMPLE. Real content is kept. Continue? [y/N] ")
            if answer.strip().lower() not in {"y", "yes"}:
                raise CommandError("Cancelled.")
        deleted = delete_sample_data()
        if not deleted:
            self.stdout.write("No sample data found.")
            return
        for label, count in sorted(deleted.items()):
            self.stdout.write(f"  deleted {count:>3} × {label}")
        self.stdout.write(self.style.SUCCESS("Sample data removed."))
