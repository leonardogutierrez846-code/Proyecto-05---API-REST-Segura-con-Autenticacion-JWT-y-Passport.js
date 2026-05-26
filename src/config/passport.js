const passport = require("passport");
const { Strategy, ExtractJwt } = require("passport-jwt");

const User = require("../models/User");

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET
};

passport.use(
  new Strategy(options, async (jwt_payload, done) => {
    try {

      const user = await User.findById(jwt_payload.id).select("-passwordHash");

      if (!user) {
        return done(null, false);
      }

      return done(null, user);

    } catch (error) {
      return done(error, false);
    }
  })
);

module.exports = passport;