import { useEffect } from "react";
import ProfileContainer from "../components/profile/ProfileContainer";
import ProfilePosts from "../components/profile/ProfilePosts";
import useAuth from "../hooks/useAuth";
import useAxios from "../hooks/useAxios";
import useProfile from "../hooks/useProfile";
import { actions } from "../action";

export default function ProfilePage() {
  const { auth } = useAuth();
  const { api } = useAxios();
  const { state, dispatch } = useProfile();

  useEffect(() => {
    if (!auth?.user?._id) return; // skip until ID is ready

    const fetchProfile = async () => {
      dispatch({
        type: actions.profile.DATA_FETCHING,
      });

      try {
        const [userRes, postsRes] = await Promise.all([
          api.get(
            `${import.meta.env.VITE_BASE_URL}/api/users/${auth?.user?._id}`
          ),
          api.get(`${import.meta.env.VITE_BASE_URL}/api/posts`),
        ]);

        const singleUserPosts = postsRes?.data?.filter(
          (post) => post.userId === auth?.user?._id
        );

        if (userRes.status === 200 && postsRes.status === 200) {
          dispatch({
            type: actions.profile.DATA_FETCHED,
            data: userRes?.data,
            posts: singleUserPosts,
          });
        }
      } catch (error) {
        dispatch({
          type: actions.profile.DATA_FETCHED_ERROR,
          error: error.message,
        });
      }
    };

    fetchProfile();
  }, [auth?.user?._id]);

  if (state?.loading) return <p className="text-center">Data loading</p>;
  if (state?.error)
    return <p className="text-center">Data Fetching Error: {state.error}</p>;
  return (
    <div className="main-container">
      <ProfileContainer state={state} />
      <ProfilePosts posts={state?.posts} />
    </div>
  );
}
