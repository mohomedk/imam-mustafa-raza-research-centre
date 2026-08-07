const NOORI_LIBRARY_ENDPOINT =
  "https://noori.org/packages/resources/processors/resources.php";

type NooriBook = {
  id: number;
  title: string;
  img: string;
  link: string;
};

export async function GET() {
  const form = new FormData();
  form.set("type", "all");
  form.set("type-id", "0");
  form.set("sort", "NEW");
  form.set("limit", "500");
  form.set("page", "0");
  form.set("search-term", "");
  form.set("exclude-id", "");
  form.set("params", "{}");
  form.set("filters", "{}");
  form.set("get-limits", "true");
  form.set("display-type", "grid");

  try {
    const response = await fetch(NOORI_LIBRARY_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: form,
    });

    if (!response.ok) {
      return Response.json(
        { error: "The Noori catalogue is temporarily unavailable." },
        { status: 502 },
      );
    }

    const payload = (await response.json()) as { data?: NooriBook[]; max?: number };
    const books = (payload.data ?? []).map(({ id, title, img, link }) => ({
      id,
      title,
      img,
      link,
    }));

    return Response.json(
      { books, total: payload.max ?? books.length },
      {
        headers: {
          "Cache-Control": "public, max-age=900, s-maxage=3600",
        },
      },
    );
  } catch {
    return Response.json(
      { error: "The Noori catalogue is temporarily unavailable." },
      { status: 502 },
    );
  }
}
