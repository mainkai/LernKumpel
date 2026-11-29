// Credit one solved answer. Firestore retries the read/update if another game changes the balance.
async function creditMathCoins(profileId, amount) {
  const db = firebase.firestore();
  const ref = db.collection('global_profiles').doc(profileId);
  await db.runTransaction(async (transaction) => {
    const profile = await transaction.get(ref);
    transaction.update(ref, { coins: profile.data().coins + amount });
  });
}
