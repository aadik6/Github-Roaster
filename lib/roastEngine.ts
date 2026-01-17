export function generateRoast(user: any, repos: any[]) {
  const roasts: string[] = [];

  if (user.public_repos === 0) {
    roasts.push("Zero repositories. Your GitHub exists only for decoration.");
  }

  if (user.followers < 5) {
    roasts.push("More commits than followers. Fame is still loading.");
  }

  const forked = repos.filter(r => r.fork).length;
  const originals = repos.length - forked;

  if (forked > originals) {
    roasts.push("Forking projects like a buffet, cooking none of them.");
  }

  const langCount: Record<string, number> = {};
  repos.forEach(repo => {
    if (repo.language) {
      langCount[repo.language] = (langCount[repo.language] || 0) + 1;
    }
  });

  const topLang = Object.entries(langCount).sort((a, b) => b[1] - a[1])[0]?.[0];

  if (topLang === "JavaScript") {
    roasts.push("JavaScript everywhere. Type safety left the chat.");
  }

  if (roasts.length === 0) {
    roasts.push("Nothing roastable found. Surprisingly decent developer.");
  }

  return roasts.slice(0, 3);
}
