module.exports = async function prepareLoginDatabase(db) {
  const users = db.collection("data");

  // Eski username indexini yangi nomga moslaymiz.
  try {
    await users.dropIndex("username_1");
  } catch (err) {
    // Index yoki collection hali bo‘lmasa davom etamiz.
    if (err.code !== 27 && err.code !== 26) {
      throw err;
    }
  }

  const oldUsers = await users
    .find({
      username: { $exists: true },
      passwordHash: { $exists: true },
    })
    .toArray();

  for (const user of oldUsers) {
    await users.updateOne(
      { _id: user._id },
      {
        $rename: {
          username: "name",
          passwordHash: "password",
        },

        $set: {
          user_id: user._id.toString(),
        },

        $unset: {
          createdAt: "",
        },
      },
    );
  }

  await Promise.all([
    users.createIndex({ name: 1 }, { unique: true }),

    users.createIndex({ user_id: 1 }, { unique: true }),

    db
      .collection("sessions")
      .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),

    db
      .collection("login_limits")
      .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ]);
};
