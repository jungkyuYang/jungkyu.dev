interface ProfileSummaryProps {
  name?: string | null;
  bio?: string | null;
}

export const ProfileSummary = ({ name, bio }: ProfileSummaryProps) => (
  <div className="max-w-2xl text-lg !text-zinc-700 dark:!text-zinc-400">
    <p>
      Hi, my name is {name}
      {'. '}
      {bio}
    </p>
  </div>
);
