from datetime import datetime, timedelta, timezone
from secrets import token_urlsafe

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

passwords = PasswordHasher()
digest = passwords.hash("synthetic-demo-password")
assert digest.startswith("$argon2id$")
assert passwords.verify(digest, "synthetic-demo-password")
try:
    passwords.verify(digest, "incorrect-demo-password")
except VerifyMismatchError:
    pass
else:
    raise AssertionError("Wrong password accepted")

# In this local fixture the issuer and verifier share an ephemeral key.
key = token_urlsafe(32)
now = datetime.now(timezone.utc)
issuer = "https://issuer.example"
audience = "studioflow-lab"

def issue(expiry, aud=audience, iss=issuer):
    return jwt.encode({"sub": "demo-user", "iss": iss, "aud": aud, "exp": expiry}, key, algorithm="HS256")

def subject(token):
    claims = jwt.decode(token, key, algorithms=["HS256"], issuer=issuer, audience=audience,
                        options={"require": ["sub", "iss", "aud", "exp"]})
    return claims["sub"]

assert subject(issue(now + timedelta(minutes=2))) == "demo-user"
for denied in (issue(now - timedelta(minutes=2)), "invalid-demo-token",
               issue(now + timedelta(minutes=2), "other-service"),
               issue(now + timedelta(minutes=2), iss="https://other-issuer.example")):
    try:
        subject(denied)
    except jwt.InvalidTokenError:
        pass
    else:
        raise AssertionError("Invalid fixture accepted")
