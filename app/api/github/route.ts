import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { username } = await req.json();

  if (!username) {
    return NextResponse.json({ error: "Username required" }, { status: 400 });
  }

  // 1. Fetch GitHub data
  const userRes = await fetch(`https://api.github.com/users/${username}`);
  const repoRes = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=100`
  );

  if (!userRes.ok) {
    return NextResponse.json({ error: "GitHub user not found" }, { status: 404 });
  }

  const user = await userRes.json();
  const repos = await repoRes.json();


  // 2. Prepare AI-friendly summary (IMPORTANT)
  const forked = repos.filter((r: any) => r.fork).length;
  const languages: Record<string, number> = {};

  repos.forEach((r: any) => {
    if (r.language) {
      languages[r.language] = (languages[r.language] || 0) + 1;
    }
  });

  const topLang = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])[0]?.[0];

  const summary = `
GitHub Profile:
- Username: ${user.login}
- Public repos: ${user.public_repos}
- Followers: ${user.followers}
- Following: ${user.following}
- Account created: ${user.created_at}
- Forked repos: ${forked}
- Most used language: ${topLang || "Unknown"}
`;

  // 3. Send to AI
  const aiRes = await fetch(`${process.env.GEN_AI_MODEL}`, {
    method: "POST",
    headers: {
      "x-goog-api-key": `${process.env.GEM_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents:[
        {
            parts:[
                {
                    text: `You are a witty, sarcastic, humorous roaster. 
Roast the following GitHub user based on their profile summary:
${summary}

Make it funny, clever, and playful. 
Do not be mean or offensive. 
Keep the roast concise — a maximum of 10 lines. 
You can use multiple sentences per line if needed, but do not exceed 10 lines.`


                }
            ]
        }
      ]
    })
  });

  const aiData = await aiRes.json();
  const responseText = aiData.candidates[0].content.parts[0].text;


  return NextResponse.json({
    user: user.login,
    roast: responseText
  });
}
