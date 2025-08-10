export default function ProfilePosts({ posts }) {
  return (
    <section>
      <h3 className="font-semibold text-lg mb-4">Posts</h3>

      <div className="grid grid-cols-3 gap-1">
        {(posts || []).map((post) => (
          <a href="./post-details.html" key={post._id}>
            <div className="relative">
              <img src={post?.image} alt="Post" className="w-full grid-image" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
