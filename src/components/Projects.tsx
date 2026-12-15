export default function Projects() {
    return (
        <section className="block-section" id="projects">
            <h2>Things I’ve built</h2>
            <article className="project">
                <h3><a href="https://github.com/KentoBaguetti/seigyo" target="_blank" rel="noopener noreferrer">Seigyo</a></h3>
                <p>Terminal UI for agent orchestration.</p>
            </article>
            <article className="project">
                <h3><a href="https://github.com/KentoBaguetti/chess-reviewer" target="_blank" rel="noopener noreferrer">Chess Reviewer</a></h3>
                <p>Chess.com game reviewer + lessons.</p>
            </article>
            <article className="project">
                <h3><a href="https://github.com/KentoBaguetti/Web-Crawler-GO" target="_blank" rel="noopener noreferrer">Go Web Crawler</a></h3>
                <p>A web crawler that takes in an initial URL and an array of keywords, and searches for other links on the page with matching keywords. The crawler then searches matching links with BFS until certain end conditions are met.</p>
            </article>
        </section>
    );
}
