// scripts/simple-test.js
const path = require('path')

// Coba require dengan path absolute
const prismaModulePath = path.join(process.cwd(), 'src/generated/prisma')

console.log('Trying to require:', prismaModulePath)

try {
  const prismaModule = require(prismaModulePath)
  console.log('✅ Module loaded successfully!')
  console.log('Exports:', Object.keys(prismaModule))
  
  if (prismaModule.PrismaClient) {
    console.log('✅ PrismaClient export found!')
    
    // Test connection singkat
    const prisma = new prismaModule.PrismaClient()
    await prisma.$connect()
    console.log('✅ Database connected!')
    
    const userCount = await prisma.user.count()
    console.log(`✅ User count: ${userCount}`)
    
    await prisma.$disconnect()
  } else {
    console.log('❌ PrismaClient not found in exports')
    console.log('Available exports:', Object.keys(prismaModule))
  }
  
} catch (error) {
  console.error('❌ Error:', error.message)
  
  // Coba cari module di node_modules
  console.log('\nTrying from node_modules...')
  try {
    const { PrismaClient } = require('@prisma/client')
    console.log('✅ Found PrismaClient in @prisma/client')
  } catch (err2) {
    console.error('❌ Not found in @prisma/client either')
  }
}