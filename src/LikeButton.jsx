import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

function getUserId() {
  let id = localStorage.getItem("portfolioUserId");
  if (!id) {
    id = "user_" + Math.random().toString(36).substring(2, 11);
    localStorage.setItem("portfolioUserId", id);
  }
  return id;
}

// Firebase is loaded on demand so it doesn't slow down the first paint.
async function getLikesDoc() {
  const [{ db }, firestore] = await Promise.all([
    import("./firebase"),
    import("firebase/firestore"),
  ]);
  return { ref: firestore.doc(db, "likes", "main"), ...firestore };
}

const likedRecently = (data) => {
  const last = data?.likedUsers?.[getUserId()];
  return Boolean(last) && Date.now() - last < THIRTY_DAYS;
};

function LikeButton() {
  const [likes, setLikes] = useState(null);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let ignore = false;

    (async () => {
      try {
        const { ref, getDoc } = await getLikesDoc();
        const data = (await getDoc(ref)).data();
        if (ignore) return;
        setLikes(data?.count || 0);
        setLiked(likedRecently(data));
      } catch (error) {
        console.error("Error loading likes:", error);
      }
    })();

    return () => {
      ignore = true;
    };
  }, []);

  const handleLike = async () => {
    if (liked || busy) return;
    setBusy(true);
    try {
      const { ref, getDoc, setDoc, updateDoc, increment } = await getLikesDoc();
      const snap = await getDoc(ref);
      const data = snap.data();

      if (!likedRecently(data)) {
        const userId = getUserId();
        if (snap.exists()) {
          await updateDoc(ref, {
            count: increment(1),
            [`likedUsers.${userId}`]: Date.now(),
          });
        } else {
          await setDoc(ref, { count: 1, likedUsers: { [userId]: Date.now() } });
        }
      }

      setLikes((data?.count || 0) + (likedRecently(data) ? 0 : 1));
      setLiked(true);
    } catch (error) {
      console.error("Error updating like:", error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      className={liked ? "like liked" : "like"}
      onClick={handleLike}
      aria-pressed={liked}
      aria-label={liked ? "You liked this portfolio" : "Like this portfolio"}
    >
      <FaHeart aria-hidden="true" />
      <span>{likes ?? "–"}</span>
    </button>
  );
}

export default LikeButton;
