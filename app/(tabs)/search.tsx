import { icons } from '@/assets/constants/icons'
import { images } from '@/assets/constants/images'
import MovieCard from '@/components/MovieCard'
import SearchBar from '@/components/SearchBar'
import { fetchMovies } from '@/services/api'
import { updateSearchCount } from '@/services/appwrite'
import useFetch from '@/services/useFetch'
import { useRouter } from 'expo-router'
import { useState, useEffect } from 'react'
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'


const search = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const { data, loading, error, refetch, reset } = useFetch(() => fetchMovies({ query: searchQuery }), false)

  useEffect(() => {

    const timeoutId = setTimeout(async () => {

      if (searchQuery.trim()) {

        await refetch()
      } else {
        reset()
      }
    }, 500)

    return () => clearTimeout(timeoutId)

  }, [searchQuery]);

  useEffect(() => {
    if (data?.length > 0 && data?.[0]) {
      updateSearchCount(searchQuery, data[0])
    }
  }, [data]);

  return (
    <View className='flex-1 bg-primary' >
      <Image source={images.bg} className="flex-1 absolute w-full z-0" resizeMode='cover' />

      <FlatList
        className='px-5'
        data={data}
        renderItem={({ item }) => (
          <MovieCard {...item} />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: 'center',
          gap: 16,
          marginVertical: 16,

        }}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        ListEmptyComponent={
          !loading && !error ? (
            <View className='mt-10 px-5'>
              <Text className='text-center text-gray-500'>{searchQuery.trim() ? 'No results found' : 'Search for a movie'}</Text>
            </View>
          ) : null
        }
        ListHeaderComponent={
          <>
            <View className='flex-row w-full mt-20 items-center justify-center'>

              <Image source={icons.logo} className="w-12 h-10" />

            </View>
            <View className='my-5'>
              <SearchBar placeholder="Search for a movie" value={searchQuery} onChangeText={(text: string) => setSearchQuery(text)} />

            </View>
            {
              loading && (<ActivityIndicator size="large" color="#0000ff" className="my-3 self-center" />)
            }
            {error && (<Text className="text-red-500 text-center mt-10">Error: {error.message}</Text>)}
            {!loading && !error && searchQuery.trim() && data?.length > 0 && (
              <Text className='text-xl text-white font-bold'>
                Search Results for {''}
                <Text className='text-accent font-bold'>{searchQuery}</Text>
              </Text>
            )}
        </>
        }
      />
    </View>
  )
}

export default search

const styles = StyleSheet.create({})