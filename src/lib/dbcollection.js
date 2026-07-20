import mongoose from 'mongoose';
import dns from 'dns';
import { URL } from 'url';

const resolveSrvHosts = async (srvHost) => {
  const resolver = new dns.promises.Resolver();
  resolver.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

  const records = await resolver.resolveSrv(`_mongodb._tcp.${srvHost}`);
  if (!records || records.length === 0) {
    throw new Error(`No SRV records found for ${srvHost}`);
  }

  return records.map((record) => `${record.name}:${record.port}`);
};

const buildDirectMongoUri = async (srvUri) => {
  const parsed = new URL(srvUri);

  if (parsed.protocol !== 'mongodb+srv:') {
    return srvUri;
  }

  const username = parsed.username;
  const password = parsed.password;
  const database = parsed.pathname?.slice(1) || '';
  const host = parsed.hostname;
  const searchParams = parsed.searchParams;

  if (!searchParams.has('tls') && !searchParams.has('ssl')) {
    searchParams.set('tls', 'true');
  }
  if (!searchParams.has('retryWrites')) {
    searchParams.set('retryWrites', 'true');
  }
  if (!searchParams.has('w')) {
    searchParams.set('w', 'majority');
  }
  if (!searchParams.has('authSource')) {
    searchParams.set('authSource', 'admin');
  }

  const hosts = await resolveSrvHosts(host);
  const auth = username ? `${encodeURIComponent(username)}:${encodeURIComponent(password)}@` : '';
  const dbPath = database ? `/${database}` : '';

  return `mongodb://${auth}${hosts.join(',')}${dbPath}?${searchParams.toString()}`;
};

const globalAny = globalThis;
if (!globalAny._mongoose) {
  globalAny._mongoose = { conn: null, promise: null, uri: null };
}

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error('MONGO_URI is not defined in .env.local');
    }

    const connectUri = uri.startsWith('mongodb+srv://') ? await buildDirectMongoUri(uri) : uri;

    if (globalAny._mongoose.conn && mongoose.connection.readyState === 1) {
      if (globalAny._mongoose.uri === connectUri) {
        return globalAny._mongoose.conn;
      }
      await mongoose.disconnect();
      globalAny._mongoose = { conn: null, promise: null, uri: null };
    }

    if (!globalAny._mongoose.promise) {
      globalAny._mongoose.promise = mongoose
        .connect(connectUri)
        .then((mongooseInstance) => {
          globalAny._mongoose.conn = mongooseInstance;
          globalAny._mongoose.uri = connectUri;
          return mongooseInstance;
        });
    }

    await globalAny._mongoose.promise;
    console.log('✅ Connected to the database');
    return globalAny._mongoose.conn;
  } catch (err) {
    console.error('❌ Database connection error:', err.message);
    throw err;
  }
};

export default connectDB;